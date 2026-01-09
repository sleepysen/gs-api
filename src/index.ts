import type { AddressInfo } from "net";
import app from "./app";
import * as http from "http";

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

server.on("connection", (str: any) => {
    const addr = str.address();
    const port = () => {
        if (typeof addr === "string") {
            return 0;
        } else {
            return (addr as AddressInfo).port;
        }
    }

    console.log(`[LOG] CONNECTION ${str.remoteAddress}:${port()}`);
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});