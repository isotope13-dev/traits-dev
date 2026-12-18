<?php

namespace App\Services;

use GuzzleHttp\Client;

class PartnerApiClient
{
    private Client $client;

    public function __construct(private string $baseUrl)
    {
        $this->client = new Client();
    }

    // Exchange the operator's own credentials for an API token.
    public function fetchToken(string $username, string $password): ?string
    {
        $response = $this->client->post($this->baseUrl, [
            'form_params' => [
                'username' => $username,
                'password' => $password,
            ],
        ]);

        $body = json_decode($response->getBody()->getContents(), true);

        return $body['token'] ?? null;
    }
}
