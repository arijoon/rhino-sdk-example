{
  description = "Rhino sdk example";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/8b27c1239e5c421a2bbc2c65d52e4a6fbf2ff296";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs =
    {
      self,
      nixpkgs,
      flake-utils,
      ...
    }:
    flake-utils.lib.eachDefaultSystem (
      system:
      let
        pkgs = import nixpkgs { inherit system; };
        loadApiKey = pkgs.writeShellScriptBin "with-api-key" ''
          # Use system git and gpg

          GIT_ROOT=$(git rev-parse --show-toplevel)
          API_KEY_FILE="$GIT_ROOT/API_KEY.asc"

          if [[ ! -f $API_KEY_FILE ]]; then
              echo "Error: $API_KEY_FILE not found"
              exit 1
          fi

          # Decrypt the API key
          API_KEY=$(gpg --decrypt "$API_KEY_FILE" 2>/dev/null)
          API_KEY="$API_KEY" "$@"
        '';
      in
      {
        devShells.default = pkgs.mkShell {
          buildInputs = with pkgs; [
            nodejs
            pnpm
            dprint
            loadApiKey
          ];
        };
      }
    );
}
