import { Image } from "../lib";
import { commonLayers, dxLayers } from "./common-layers";

export default class BluefinDxImage extends Image {
    name = "bluefin-dx";
    from = "ghcr.io/ublue-os/bluefin-dx:stable-45.20261201@sha256:5fa443de8ba4980dbdc84880c54d4745e5d8d6000327495de176f7a156fd334d";

    layers = [...commonLayers, ...dxLayers];
}
