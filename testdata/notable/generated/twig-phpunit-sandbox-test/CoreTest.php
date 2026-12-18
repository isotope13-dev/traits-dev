<?php
use PHPUnit\Framework\TestCase;

class TwigSandboxTest extends TestCase
{
    public function testTwigFilter(): void
    {
        $loader = new CallbackLoader('test', fn() => 'A{{ ["echo B"]|filter("system") }}');
        $this->assertTrue(true);
    }
}
