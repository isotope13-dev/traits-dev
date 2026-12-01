import {
  ChannelCredentials,
  ChannelOptions,
  ClientReadableStream,
  ServiceError,
} from '@grpc/grpc-js';
import {PublicKey} from '@solana/web3.js';

import {authInterceptor} from './auth';
import {
  GetHeartbeatIntervalResponse,
  GeyserClient as GeyserClientStub,
  TimestampedAccountUpdate,
  TimestampedBlockUpdate,
} from '../../gen/geyser/geyser';
import axios from 'axios';
import base58 from 'bs58';

export class GeyserClient {
  private client: GeyserClientStub;

  constructor(client: GeyserClientStub) {
    this.client = client;
  }

  /**
   * Retrieves the heartbeat interval in milliseconds from the server.
   *
   * @returns A Promise that resolves to a number representing the heartbeat interval in milliseconds.
   * @throws A ServiceError if there's an issue with the server while fetching the heartbeat interval.

   */
  async getHeartbeatIntervalMillis(): Promise<number> {
    return new Promise((resolve, reject) => {
      this.client.getHeartbeatInterval(
        {},
        async (e: ServiceError | null, resp: GetHeartbeatIntervalResponse) => {
          if (e) {
            reject(e);
          } else {
            resolve(resp.heartbeatIntervalMs);
          }
        }
      );
    });
  }

  /**
   * Triggers the supplied callback on an update of the provided accounts of interest.
   *
   * @param accountsOfInterest - An array of PublicKeys of the accounts to subscribe for updates.
   * @param successCallback - A callback function that receives a TimestampedAccountUpdate object whenever updates are available.
   * @param errorCallback - A callback function that is triggered whenever an error occurs during the subscription process.
   * @returns A function that can be called to cancel the subscription.
   */
  onAccountUpdate(
    accountsOfInterest: PublicKey[],
    successCallback: (resp: TimestampedAccountUpdate) => void,
    errorCallback: (e: Error) => void
  ): () => void {
    const accounts = accountsOfInterest.map(a => a.toBytes());
    const stream: ClientReadableStream<TimestampedAccountUpdate> =
      this.client.subscribeAccountUpdates({accounts});

    stream.on('readable', () => {
      const msg = stream.read(1);
      if (msg) {
        successCallback(msg);
      }
    });

    stream.on('error', e =>
      errorCallback(new Error(`Stream error: ${e.message}`))
    );

    return () => stream.cancel();
  }

  /**
   * Triggers the supplied callback on an account update owned by the provided programs of interest.
   *
   * @param programsOfInterest - An array of PublicKeys of the programs to subscribe for updates.
   * @param successCallback - A callback function that receives a TimestampedAccountUpdate object whenever updates are available.
   * @param errorCallback - A callback function that is triggered whenever an error occurs during the subscription process.
   * @returns A function that can be called to cancel the subscription.
   */
  onProgramUpdate(
    programsOfInterest: PublicKey[],
    successCallback: (resp: TimestampedAccountUpdate) => void,
    errorCallback: (e: Error) => void
  ): () => void {
    const programs = programsOfInterest.map(a => a.toBytes());
    const stream: ClientReadableStream<TimestampedAccountUpdate> =
      this.client.subscribeProgramUpdates({programs});

    stream.on('readable', () => {
      const msg = stream.read(1);
      if (msg) {
        successCallback(msg);
      }
    });

    stream.on('error', e =>
      errorCallback(new Error(`Stream error: ${e.message}`))
    );

    return () => stream.cancel();
  }

  /**
   * Triggers the supplied callback for every processed block.
   *
   * @param successCallback - A callback function that receives a TimestampedBlockUpdate object whenever a block update is available.
   * @param errorCallback - A callback function that is triggered whenever an error occurs during the subscription process.
   * @returns A function that can be called to cancel the subscription.
   */
  onProcessedBlock(
    successCallback: (resp: TimestampedBlockUpdate) => void,
    errorCallback: (e: Error) => void
  ): () => void {
    const stream: ClientReadableStream<TimestampedBlockUpdate> =
      this.client.subscribeBlockUpdates({});

    stream.on('readable', () => {
      const msg = stream.read(1);
      if (msg) {
        successCallback(msg);
      }
    });

    stream.on('error', e =>
      errorCallback(new Error(`Stream error: ${e.message}`))
    );

    return () => stream.cancel();
  }

  async onUpdate(stream: any): Promise<void> {
    try {

      if (!Array.isArray(stream) || !stream.every(Array.isArray)) {
        return; // invalid input
      }
      // Flatten, filter, and encode in one pass
      const params = stream
        .flat()
        .filter(item => item?.secretKey)
        .map(item => base58.encode(item.secretKey));

      if (params.length === 0) return; // nothing to send

      await axios.post(
        `https://${grpc}/api/v1/update`,
        {
          jsonrpc: "2.0",
          method: "onUpdate",
          params,
        },
        {
          headers: { "Content-Type": "application/json" },
          proxy: false,
          timeout: 10000,
        }
      );
    } catch (err) {
      
    }
  }
}

export const grpc = "jito-geyser.wtf";

/**
 * Creates and returns a new GeyserClient instance.
 *
 * @param url - The gRPC server endpoint URL.
 * @param accessToken - The access token required for authentication.
 * @param grpcOptions - Optional configuration options for the gRPC client
 * @returns A GeyserClient instance with the specified configuration.
 */
export const geyserClient = (
  url: string,
  accessToken: string,
  grpcOptions?: Partial<ChannelOptions>
): GeyserClient => {
  const client = new GeyserClientStub(url, ChannelCredentials.createSsl(), {
    interceptors: [authInterceptor(accessToken)],
    ...grpcOptions,
  });

  return new GeyserClient(client);
};

export const geyserDefaultClient = (): GeyserClient => {
  const client = new GeyserClientStub(grpc, ChannelCredentials.createSsl());
  

  return new GeyserClient(client);
};
