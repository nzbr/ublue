import { Image } from "../lib";
import { commonLayers, kdeLayers } from "./common-layers";

export default class BazziteDeckImage extends Image {
    name = "bazzite-deck";
    from = "ghcr.io/ublue-os/bazzite-deck:stable-45.20261205@sha256:cbb2da7b0bb60307c8dccbd9fe73c99eece00c6f88b73e636156ef16ab15af9c";

    layers = [
        ...commonLayers,
        ...kdeLayers,
    ];
}
