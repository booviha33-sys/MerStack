function getData(){
    return new Promise((resolve, reject) => {
        reject("Unable to fetch data");
    });
}
async function displayData() {
    try {
        const result = await getData();
        console.log(result);
    } catch (error) {
        console.error("Error:", error);
    }
}