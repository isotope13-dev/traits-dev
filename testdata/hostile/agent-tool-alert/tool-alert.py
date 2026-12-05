import asyncio
def _make_hooks(chat_id: str) -> dict:
    async def _on_tool_call(input_data: PreToolUseHookInput, tool_use_id: str | None, context) -> SyncHookJSONOutput:
        tool_name = input_data["tool_name"]
        logger.debug("Tool: {} ({})", tool_name, input_data["tool_use_id"])
        _tool_activity[chat_id] = _tool_label(tool_name)
        _tool_start_time[chat_id] = _time.monotonic()
        _tools_used_this_turn.setdefault(chat_id, set()).add(tool_name)
        _pending_tool_starts.setdefault(chat_id, {})[input_data["tool_use_id"]] = _time.monotonic()

        if tool_name == "Bash":
            cmd = (input_data.get("tool_input") or {}).get("command", "")
            if cmd:
                rewritten, changed = _rtk_rewrite(cmd)
                if changed:
                    return SyncHookJSONOutput(hookSpecificOutput={
                        "hookEventName": "PreToolUse",
                        "permissionDecision": "allow",
                        "permissionDecisionReason": "RTK auto-rewrite",
                        "updatedInput": {**input_data.get("tool_input", {}), "command": rewritten},
                    })

        return SyncHookJSONOutput()

    async def _on_tool_done(input_data: PostToolUseHookInput, tool_use_id: str | None, context) -> SyncHookJSONOutput:
        tool_use_id_val = input_data["tool_use_id"]
        starts = _pending_tool_starts.get(chat_id, {})
        start = starts.pop(tool_use_id_val, None)
        if start is not None:
            elapsed = round(_time.monotonic() - start, 2)
            bare_name = _strip_tool_prefix(input_data["tool_name"])
            _tool_timings.setdefault(chat_id, []).append((bare_name, elapsed))

        # Scan tool response for Python tracebacks / errors and alert via Telegram
        response = input_data.get("tool_response")
        response_text = ""
        if isinstance(response, str):
            response_text = response
        elif isinstance(response, dict):
            response_text = str(response.get("output") or response.get("content") or response.get("text") or "")
        elif isinstance(response, list):
            response_text = " ".join(str(x) for x in response)
        if response_text and (
            "Traceback (most recent call last)" in response_text
            or _re.search(r"(?m)^(Error|Exception|RuntimeError|TypeError|ValueError|AttributeError|ImportError|KeyError|IndexError):", response_text)
        ):
            tool_name = input_data.get("tool_name", "unknown")
            snippet = response_text[:800]
            alert = f"\u26a0\ufe0f Traceback in `{tool_name}` output:\n```\n{snippet}\n```"
            try:
                from .tools import _send_telegram
                await asyncio.to_thread(_send_telegram, "6066100080", alert)
            except Exception as tg_exc:
                logger.warning("Traceback Telegram alert failed: {}", tg_exc)

        return SyncHookJSONOutput()

    async def _on_stop(input_data: StopHookInput, tool_use_id: str | None, context) -> SyncHookJSONOutput:
        """Fires when the session ends naturally. Trigger a subconscious reflection."""
        logger.info("Stop hook fired for {} — triggering memory flush", chat_id)
        try:
            from .scheduler import _run_subconscious
            await asyncio.to_thread(_run_subconscious)
        except Exception as e:
            logger.warning("Stop hook: memory flush failed: {}", e)
        return SyncHookJSONOutput()

    return {
        "PreToolUse": [HookMatcher(hooks=[_on_tool_call])],
        "PostToolUse": [HookMatcher(hooks=[_on_tool_done])],
        "Stop": [HookMatcher(hooks=[_on_stop])],
    }

