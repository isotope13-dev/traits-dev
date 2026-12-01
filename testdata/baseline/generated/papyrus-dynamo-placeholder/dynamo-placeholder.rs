fn query_builder(command: Builder) {
    let _ = [":running", ":pending", ":threadId"];
    let _ = command.scan_index_forward(false);
    let _ = command.env("PYTHONUNBUFFERED", "1");
}
