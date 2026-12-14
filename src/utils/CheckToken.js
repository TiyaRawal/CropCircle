import cookie from "js-cookie";

function CheckToken(url) {
    let token = null;

    if (url?.startsWith("/farmers/")) {
        token = cookie.get("farmerToken");
    }
    else if (url?.startsWith("/buyers/")) {
        token = cookie.get("buyerToken");
    }

    return token;
}

export default CheckToken;