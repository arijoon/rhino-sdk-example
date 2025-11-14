import { NodeRuntime } from "@effect/platform-node"
import { RhinoSdk } from "@rhino.fi/sdk"
import { Config, Effect, Redacted } from "effect"

const program = Effect.gen(function*() {
  const apiKey = yield* Config.redacted("API_KEY")
  const destinationAddress = yield* Config.string("DESTINATION_ADDRESS")
  const rhinoSdk = RhinoSdk({
    apiKey: Redacted.value(apiKey),
  })

  const address = yield* Effect.tryPromise(() =>
    rhinoSdk.api.depositAddresses.create({
      depositChains: ["POLYGON"],
      destinationAddress,
      destinationChain: "ARBITRUM",
    })
  )

  console.log(address)
})

program.pipe(
  NodeRuntime.runMain,
)
