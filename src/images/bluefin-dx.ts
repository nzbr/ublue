import { Image } from "../lib";
import { commonLayers, dxLayers } from "./common-layers";

export default class BluefinDxImage extends Image {
    name = "bluefin-dx";
    from = "ghcr.io/ublue-os/bluefin-dx:stable-45.20261222@sha256:73e57603fc365cac5d239e938780bd4a980d3e4e6616056218be109b387f3b8d";

    layers = [...commonLayers, ...dxLayers];
}
