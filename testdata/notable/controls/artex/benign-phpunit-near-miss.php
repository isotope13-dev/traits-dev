<?php
use PHPUnit\Framework\TestCase;

final class MathProbeTest extends TestCase
{
    public function testArithmetic(): void
    {
        $expected = 7 * 191;
        $this->assertSame(1337, $expected);
    }
}
