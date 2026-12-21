import { Image } from "../lib";
import { commonLayers, kdeLayers } from "./common-layers";

export default class BazziteDeckImage extends Image {
    name = "bazzite-deck";
    from = "ghcr.io/ublue-os/bazzite-deck:stable-45.20261221@sha256:b746ee32f3af052e095e1af2c8146e254fdacbd4dae38d26987e014ee4a03993";

    layers = [
        ...commonLayers,
        ...kdeLayers,
    ];
}
