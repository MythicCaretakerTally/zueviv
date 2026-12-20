// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const {
    getNewTokens
} = require("./discovery");

async function run() {

    const tokens =
        await getNewTokens();

    console.log(
        "Total Solana Token:",
        tokens.length
    );

    console.log(tokens[0]);
}

run();