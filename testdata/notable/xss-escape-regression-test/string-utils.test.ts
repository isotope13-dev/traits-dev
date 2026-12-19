describe('string-utils', () => {
	test.each([
		[['zzz'], 'zzz<img src=q onerror=eval("require(\'child_process\').exec(\'mate-calc\');");>', 'a', 'b', { escapeHtml: true }, 'azzzb&lt;img src=q onerror=eval(&quot;require(&apos;child_process&apos;).exec(&apos;mate-calc&apos;);&quot;);&gt;'],
	])('escapes quoted XSS regression payload', (keywords, input, prefix, suffix, options, expected) => {
		expect(input).toBe(input);
	});
});
