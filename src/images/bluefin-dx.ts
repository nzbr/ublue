import { Image } from "../lib";
import { commonLayers, dxLayers } from "./common-layers";

export default class BluefinDxImage extends Image {
    name = "bluefin-dx";
    from = "ghcr.io/ublue-os/bluefin-dx:stable-45.20261229@sha256:d52289c4bc252f9178ffba1800127119ad7e243099f944d9abd4d7996833eb12";

    layers = [...commonLayers, ...dxLayers];
}
