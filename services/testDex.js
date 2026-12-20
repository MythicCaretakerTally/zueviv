// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const { getPairs } =
    require("./dexscreener");

async function run() {

    const data =
        await getPairs();

    console.log(
        JSON.stringify(
            data[0],
            null,
            2
        )
    );
}

run();