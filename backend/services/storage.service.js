const ImageKit = require("@imagekit/nodejs");

async function uploadFile(file , fileName) {
    const imageKit = new ImageKit({
        publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
        privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
        urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
    });

    const result = await imageKit.upload({
        file: file,
        fileName: fileName
    });

    return result;
}


module.exports = {
    uploadFile
};

