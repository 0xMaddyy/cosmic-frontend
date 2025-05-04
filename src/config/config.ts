import { PublicKey } from "@solana/web3.js";

export const devmode = true

export const config = devmode ? {
    SOLANA_RPC: "https://devnet.helius-rpc.com/?api-key=d4079cbf-5910-429e-b9d0-d77d6c3bfe97",
    proPassCollection: new PublicKey("FqQ8pJYSVuYDqZY2rvMyNnQoQpyrdtPdoW9nAQ1gCyHf"),
    blessingCollection: new PublicKey("DEyraknwvhVct7Gg5tafTFoXtX5aUYPfbQKSryNGDKvX"),
    backendUrl: "https://data2.cosmiccapybaras.com/api",
} : {
    SOLANA_RPC: "https://mainnet.helius-rpc.com/?api-key=d4079cbf-5910-429e-b9d0-d77d6c3bfe97",
    proPassCollection: new PublicKey("FTuWM9G7e7iPPvSUn1yLtoQT9psBCeLWr3cn5uPNywaE"),
    blessingCollection: new PublicKey("FTuWM9G7e7iPPvSUn1yLtoQT9psBCeLWr3cn5uPNywaE"),
    backendUrl: "http://localhost:8010/api",
}
