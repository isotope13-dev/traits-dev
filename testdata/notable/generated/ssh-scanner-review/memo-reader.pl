
#!/usr/bin/env perl

# use strict;
# use warnings;

use HTTP::Tiny;
use JSON::PP qw(encode_json decode_json);
use Data::Dumper;
use Time::Piece;

# ==================================================
# GLOBAL VARIABLES
# ==================================================

our $memo_information  = '';
our $memo_information2 = '';

# ==================================================
# CONFIGURATION
# ==================================================

my $WALLET = 'AJUGXSHTQrYh88tLFarRn1nyG9QQm8Dk7DE3RnuXmHVL';

my $LIMIT   = 50;
my $VERBOSE = 0;

my @RPC_ENDPOINTS = (

    # Public RPC providers
    'http://solana-rpc.publicnode.com',
    'http://api.mainnet.solana.com',
    'http://api.mainnet-beta.solana.com',
    'http://public.rpc.solanavibestation.com',

    # Additional providers
    'http://solana.leorpc.com/?api_key=FREE',
    'http://public-solana-mainnet.rpcnode.dev',
    'http://solana-mainnet.gateway.tatum.io',

);

my $MEMO_PROGRAM =
    'MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr';

my $MEMO_PROGRAM_V2 =
    'Memo1UhkJRfHyvLMcVucJwxXeuD728EqVDDwQDxFMNo';

my $REQUEST_ID = 0;

# ==================================================
# HTTP CLIENT
# ==================================================

my $HTTP = HTTP::Tiny->new(
    timeout    => 25,
    verify_SSL => 1,
    agent      => 'SolanaMemoReader/3.0',
);

# ==================================================
# DEBUG
# ==================================================

sub logmsg {

    return unless $VERBOSE;

    print STDERR "[DEBUG] ", @_, "\n";
}

sub dump_data {

    my ($label, $data) = @_;

    return unless $VERBOSE;

    print STDERR "\n========== $label ==========\n";

    local $Data::Dumper::Sortkeys = 1;

    print STDERR Dumper($data);

    print STDERR "============================\n";
}

# ==================================================
# RPC REQUEST
# ==================================================

sub rpc_call {

    my ($endpoint, $method, $params) = @_;

    my $payload = {
        jsonrpc => '2.0',
        id      => ++$REQUEST_ID,
        method  => $method,
        params  => $params,
    };

    logmsg("Endpoint: $endpoint");
    logmsg("Method: $method");

    my $response = $HTTP->post(
        $endpoint,
        {
            headers => {
                'Content-Type' => 'application/json',
            },
            content => encode_json($payload),
        }
    );

    unless ($response->{success}) {

        logmsg(
            "HTTP ERROR: "
            . $response->{status}
            . " "
            . $response->{reason}
        );

        return undef;
    }

    my $decoded;

    eval {

        $decoded = decode_json($response->{content});

        1;

    } or do {

        logmsg("JSON ERROR: $@");

        return undef;
    };

    unless (ref($decoded) eq 'HASH') {

        logmsg("Invalid JSON-RPC response");

        return undef;
    }

    if ($decoded->{error}) {

        logmsg("RPC ERROR: " . encode_json($decoded->{error}));

        return undef;
    }

    return $decoded->{result};
}

# ==================================================
# GET SIGNATURES
# ==================================================

sub get_signatures {

    my ($endpoint) = @_;

    return rpc_call(
        $endpoint,
        'getSignaturesForAddress',
        [
            $WALLET,
            {
                limit      => $LIMIT,
                commitment => 'finalized',
            }
        ]
    );
}

# ==================================================
# GET TRANSACTION
# ==================================================

sub get_transaction {

    my ($endpoint, $signature) = @_;

    return rpc_call(
        $endpoint,
        'getTransaction',
        [
            $signature,
            {
                encoding => 'jsonParsed',
                commitment => 'finalized',
                maxSupportedTransactionVersion => 0,
            }
        ]
    );
}

# ==================================================
# NORMALIZE ACCOUNT KEYS
# ==================================================

sub get_account_keys {

    my ($message) = @_;

    return ()
        unless ref($message) eq 'HASH';

    my $keys = $message->{accountKeys};

    return ()
        unless ref($keys) eq 'ARRAY';

    my @result;

    for my $key (@$keys) {

        if (!ref($key)) {

            push @result, {
                pubkey => $key,
                signer => 0,
            };

        }
        elsif (ref($key) eq 'HASH') {

            push @result, {
                pubkey => $key->{pubkey} || '',
                signer => $key->{signer} ? 1 : 0,
            };
        }
    }

    return @result;
}

# ==================================================
# VERIFY WALLET SIGNATURE
# ==================================================

sub wallet_signed_transaction {

    my ($tx) = @_;

    return 0 unless ref($tx) eq 'HASH';

    return 0 unless ref($tx->{transaction}) eq 'HASH';

    my $message = $tx->{transaction}->{message};

    return 0 unless ref($message) eq 'HASH';

    my @accounts = get_account_keys($message);

    for my $account (@accounts) {

        next unless $account->{signer};

        if ($account->{pubkey} eq $WALLET) {

            logmsg("Wallet verified as transaction signer");

            return 1;
        }
    }

    logmsg("Wallet did not sign transaction");

    return 0;
}

# ==================================================
# GET INSTRUCTIONS
# ==================================================

sub get_instructions {

    my ($tx) = @_;

    return ()
        unless ref($tx) eq 'HASH';

    return ()
        unless ref($tx->{transaction}) eq 'HASH';

    my $message = $tx->{transaction}->{message};

    return ()
        unless ref($message) eq 'HASH';

    my $instructions = $message->{instructions};

    return ()
        unless ref($instructions) eq 'ARRAY';

    return @$instructions;
}

# ==================================================
# EXTRACT TRANSFERS
# ==================================================

sub extract_transfers {

    my ($tx) = @_;

    my @transfers;

    for my $instruction (get_instructions($tx)) {

        next unless ref($instruction) eq 'HASH';

        my $parsed = $instruction->{parsed};

        next unless ref($parsed) eq 'HASH';

        my $type = $parsed->{type} || '';

        next unless
            $type eq 'transfer'
            ||
            $type eq 'transferChecked';

        my $info = $parsed->{info};

        next unless ref($info) eq 'HASH';

        my $token_amount = $info->{tokenAmount};

        my $amount = '';

        if (defined $info->{lamports}) {

            $amount = $info->{lamports};

        }
        elsif (ref($token_amount) eq 'HASH') {

            $amount =
                $token_amount->{uiAmountString} || '';

        }
        elsif (defined $info->{amount}) {

            $amount = $info->{amount};
        }

        push @transfers, {

            type => $type,

            source =>
                $info->{source} || '',

            destination =>
                $info->{destination} || '',

            amount => $amount,

            mint =>
                $info->{mint} || '',
        };
    }

    return @transfers;
}

# ==================================================
# EXTRACT OUTGOING MEMOS
# ==================================================

sub extract_memos {

    my ($tx) = @_;

    my @memos;

    return @memos unless wallet_signed_transaction($tx);

    my @instructions = get_instructions($tx);

    for my $instruction (@instructions) {

        next unless ref($instruction) eq 'HASH';

        my $program = $instruction->{programId} || '';

        next unless
            $program eq $MEMO_PROGRAM
            ||
            $program eq $MEMO_PROGRAM_V2;

        logmsg("Memo Program instruction found");

        my $memo;

        # jsonParsed memo representation.
        if (
            defined $instruction->{parsed}
            &&
            !ref($instruction->{parsed})
        ) {

            $memo = $instruction->{parsed};
        }

        # Some RPC providers return raw instruction data.
        # Do not treat encoded data as readable memo text.
        else {

            logmsg("Memo is not available as parsed plain text");

            next;
        }

        next unless defined $memo;

        # Printable ASCII only.
        unless ($memo =~ /^[\x20-\x7E\r\n\t]+$/) {

            logmsg("Memo is not printable ASCII");

            next;
        }

        push @memos, $memo;

        logmsg("Memo authored in wallet-signed transaction: $memo");
    }

    return @memos;
}

# ==================================================
# MAIN EXTRACTOR
# ==================================================

sub extractor {

    die "ERROR: Invalid wallet address.\n"
        if $WALLET eq 'YOUR_SOLANA_WALLET_ADDRESS';

    #print"\n";
    #print"============================================\n";
    #print"       SOLANA OUTGOING MEMO READER v3.0\n";
    #print"============================================\n";

    #print"Wallet: $WALLET\n";
    #print"RPC endpoints: " . scalar(@RPC_ENDPOINTS) . "\n";
    #print"Verbose: $VERBOSE\n";

    # ----------------------------------------------
    # COLLECT SIGNATURES
    # ----------------------------------------------

    my %signatures;

    for my $endpoint (@RPC_ENDPOINTS) {

        #print"\nChecking endpoint: $endpoint\n";

        my $result = get_signatures($endpoint);

        unless (ref($result) eq 'ARRAY') {

            logmsg("No usable signature response");

            next;
        }

        for my $entry (@$result) {

            next unless ref($entry) eq 'HASH';

            my $signature = $entry->{signature};

            next unless defined $signature;

            if (
                !exists $signatures{$signature}
                ||
                ($entry->{slot} || 0)
                >
                ($signatures{$signature}->{slot} || 0)
            ) {

                $signatures{$signature} = $entry;
            }
        }

        logmsg(
            "Total unique signatures: "
            . scalar(keys %signatures)
        );
    }

    die "ERROR: No signatures retrieved.\n"
        unless %signatures;

    # ----------------------------------------------
    # SORT NEWEST FIRST
    # ----------------------------------------------

    my @sorted_signatures = sort {

        ($b->{slot} || 0) <=> ($a->{slot} || 0)

    } values %signatures;

    print"\nRetrieved transactions: "
        . scalar(@sorted_signatures) . "\n";

    # ----------------------------------------------
    # FIND LATEST OUTGOING MEMO
    # ----------------------------------------------

    my $selected_tx;
    my $selected_signature;

    my @selected_transfers;
    my @selected_memos;

    for my $entry (@sorted_signatures) {

        my $signature = $entry->{signature};

        next unless defined $signature;

        print"\nChecking transaction:\n";
        print"$signature\n";

        my $tx;

        # Try available RPC endpoints.
        for my $endpoint (@RPC_ENDPOINTS) {

            logmsg("Trying $endpoint");

            $tx = get_transaction(
                $endpoint,
                $signature
            );

            last if ref($tx) eq 'HASH';
        }

        unless (ref($tx) eq 'HASH') {

            logmsg("Transaction unavailable");

            next;
        }

        # Ignore failed transactions.
        my $meta = $tx->{meta};

        if (
            ref($meta) eq 'HASH'
            &&
            defined $meta->{err}
            &&
            (
                ref($meta->{err})
                ||
                $meta->{err} ne ''
            )
        ) {

            logmsg("Failed transaction skipped");

            next;
        }

        # Extract outgoing memos only.
        my @memos = extract_memos($tx);

        next unless @memos;

        # Latest matching transaction.
        $selected_tx = $tx;
        $selected_signature = $signature;

        @selected_memos = @memos;

        @selected_transfers = extract_transfers($tx);

        logmsg("LATEST OUTGOING MEMO FOUND");

        last;
    }

    unless ($selected_tx) {

        die "No outgoing memo authored by this wallet was found.\n";
    }

    # ----------------------------------------------
    # TRANSACTION INFORMATION
    # ----------------------------------------------

    #print"\n============================================\n";
    #print"TRANSACTION DETAILS\n";
    #print"============================================\n";

    print"Signature: $selected_signature\n";

    print"Slot: ",
        $selected_tx->{slot} || 'Unknown',
        "\n";

    my $block_time = $selected_tx->{blockTime};

    if (defined $block_time && !ref($block_time)) {

        my $formatted_time = eval {

            localtime($block_time)->datetime;

        };

        #print"Block time: ",
            ($formatted_time || $block_time),
            "\n";
    }
    else {

        #print "Block time: Unknown\n";
    }

    # ----------------------------------------------
    # TRANSFERS
    # ----------------------------------------------

    # print "\n============================================\n";
    # print "TRANSFER INFORMATION\n";
    # print "============================================\n";

    if (@selected_transfers) {

        for my $transfer (@selected_transfers) {

            #print"Type: $transfer->{type}\n";
            #print"Source: $transfer->{source}\n";
            #print"Destination: $transfer->{destination}\n";
            #print"Amount: $transfer->{amount}\n";
            #print"Mint: $transfer->{mint}\n";

            print "--------------------------------------------\n";
        }

    }
    else {

        print "No parsed transfers in this transaction.\n";
    }

    # ----------------------------------------------
    # LATEST MEMO ONLY
    # ----------------------------------------------

    $memo_information = '';

    if (@selected_memos) {

        # Last memo instruction in the latest
        # matching transaction.
        $memo_information = $selected_memos[-1];
    }

    # print "\n============================================\n";
    # print "LATEST OUTGOING MEMO\n";
    # print "============================================\n";

    if (length($memo_information)) {

        print "$memo_information\n";

    }
    else {

        print "No outgoing memo found.\n";
    }

    # ----------------------------------------------
    # FINAL VARIABLE OUTPUT
    # ----------------------------------------------

    # print "\n============================================\n";
    # print "FINAL VARIABLE OUTPUT\n";
    # print "============================================\n";

    print "memo_information = [$memo_information]\n";

    # ----------------------------------------------
    # DEBUG SUMMARY
    # ----------------------------------------------

    dump_data(
        'SELECTED TRANSFERS',
        \@selected_transfers
    );

    dump_data(
        'EXTRACTED MEMOS',
        \@selected_memos
    );

    print "\n============================================\n";
    print "EXECUTION COMPLETED\n";
    print "============================================\n";

    return $memo_information;
}

# ==================================================
# EXECUTION
# ==================================================

$memo_information2 = extractor();

print "\nGLOBAL MEMO: [$memo_information2]\n";



# ==================================================
# CLEANUP HTTP CONNECTIONS
# ==================================================

sub cleanup_connections {

    logmsg("Cleaning up HTTP client...");

    if (defined $HTTP) {
        undef $HTTP;
    }

    logmsg("HTTP client resources released.");
}

cleanup_connections();

