<?php

declare(strict_types=1);

namespace Acme\Testing;

use Acme\Http\GuardedFetcher;
use Acme\Xml\SafeXml;
use Acme\Xml\UnsafeXmlException;
use Symfony\Component\HttpClient\MockHttpClient;
use Symfony\Component\HttpClient\Response\MockResponse;

/**
 * Shared tests: an application test case uses this trait to prove its fetcher
 * and XML loader refuse SSRF redirects and external entities.
 */
trait RedirectRefusalTestTrait
{
    public function testRedirectToMetadataIsRefused(): void
    {
        $client = new MockHttpClient([
            new MockResponse('', ['http_code' => 302, 'response_headers' => ['Location: http://169.254.169.254/latest/meta-data/']]),
        ]);
        $result = (new GuardedFetcher($client))->fetch('http://93.184.215.14/start');
        $this->assertTrue($result->blocked);
    }

    public function testXmlWithExternalEntityIsRefused(): void
    {
        $this->expectException(UnsafeXmlException::class);
        SafeXml::loadXml('<?xml version="1.0"?><!DOCTYPE a [<!ENTITY x SYSTEM "file:///etc/passwd">]><a>&x;</a>');
    }
}
