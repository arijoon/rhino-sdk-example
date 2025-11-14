# Rhino SDK attempt

Try to setup RHINO sdk to attempt a bridge

`PRIVATE_KEY` env variable to be passed in for the EVM private key for submitting transactions

## setup

Load up the flake shell with direnv and then use command below. Without nix+direnv, you can also just install pnpm and nodejs

```sh
pnpm install
```

## run

```sh
PRIVATE_KEY="YOUR_EVM_PRIVATE_KEY" DESTINATION_ADDRESS="0xYOUR_ADDRESS" with-api-key pnpm run run
```

## Issues

using `type: module` returns error: SyntaxError: The requested module '@rhino.fi/sdk' does not provide an export named 'RhinoSdk'
