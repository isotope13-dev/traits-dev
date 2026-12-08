<?php
// Minimized VaultPress-shaped control: the request is authenticated by a
// cryptographic signature over the POST body before it reaches
// unserialize(), so the input is not attacker-controlled. Expect the
// unserialize-post finding at notable, not suspicious.
class SignatureGatedPostUnserializeControl
{
    public function parse_request()
    {
        if ( ! $this->validate_api_signature() ) {
            die( 'invalid api call signature' );
        }

        if ( isset( $_POST['pings'] ) ) {
            foreach ( unserialize( $_POST['pings'] ) as $ping ) {
                // ... handle ping ...
            }
        }
    }

    private function validate_api_signature()
    {
        // HMAC over the request body compared with hash_equals.
        return true;
    }
}
