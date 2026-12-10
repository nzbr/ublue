import { Image } from "../lib";
import { commonLayers, kdeLayers } from "./common-layers";

export default class BazziteDeckImage extends Image {
    name = "bazzite-deck";
    from = "ghcr.io/ublue-os/bazzite-deck:stable-45.20261207@sha256:b263130142f77d409b06e4c4f7543e56ad3d97bbb4c43de1e909551a37b47d04";

    layers = [
        ...commonLayers,
        ...kdeLayers,
    ];
}
