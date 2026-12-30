import { Image } from "../lib";
import { commonLayers, kdeLayers } from "./common-layers";

export default class BazziteDeckImage extends Image {
    name = "bazzite-deck";
    from = "ghcr.io/ublue-os/bazzite-deck:stable-45.20261228@sha256:1729e61068f77ef32fb9d50c919015e598f0f966da7b01b1558db49f9e23a011";

    layers = [
        ...commonLayers,
        ...kdeLayers,
    ];
}
