import { NodeRuntime } from "@effect/platform-node"
import { RhinoSdk } from "@rhino.fi/sdk"
import { SupportedChains, SupportedTokens } from "@rhino.fi/sdk"
import { getEvmChainAdapterFromPrivateKey } from "@rhino.fi/sdk/adapters/evm"
import { Config, Effect, Redacted } from "effect"

const program = Effect.gen(function*() {
  const apiKey = yield* Config.redacted("API_KEY")
  const privateKey = yield* Config.redacted("PRIVATE_KEY")
  const destinationAddress = yield* Config.string("DESTINATION_ADDRESS")
  const rhinoSdk = RhinoSdk({
    apiKey: Redacted.value(apiKey),
  })

  // SDA does not work without pre-auth
  // const address = yield* Effect.tryPromise(() =>
  //   rhinoSdk.api.depositAddresses.create({
  //     depositChains: ["POLYGON"],
  //     destinationAddress,
  //     destinationChain: "ARBITRUM",
  //   })
  // )

  const result = yield* Effect.tryPromise(() =>
    rhinoSdk.bridge({
      amount: "1",
      chainIn: SupportedChains.POLYGON,
      chainOut: SupportedChains.ARBITRUM_ONE,
      depositor: destinationAddress,
      mode: "pay",
      recipient: destinationAddress,
      token: SupportedTokens.USDC,
      type: "bridge",
    }, {
      getChainAdapter: chainConfig =>
        getEvmChainAdapterFromPrivateKey(
          Redacted.value(privateKey),
          chainConfig,
        ),
      hooks: {
        onBridgeStatusChange: status => console.log("Bridge status changed", status),
      },
    })
  )

  yield* Effect.log("Completed bridge", result)
})

program.pipe(
  NodeRuntime.runMain,
)
