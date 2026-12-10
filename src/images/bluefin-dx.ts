import { Image } from "../lib";
import { commonLayers, dxLayers } from "./common-layers";

export default class BluefinDxImage extends Image {
    name = "bluefin-dx";
    from = "ghcr.io/ublue-os/bluefin-dx:stable-45.20261208@sha256:d9e92b426061f8290838fd8ea49058596ccd3ecde852495ab755fea41545e8fe";

    layers = [...commonLayers, ...dxLayers];
}
