const API_URL = "https://qddx23cbd3.execute-api.ap-south-1.amazonaws.com/prod/upload";

document.getElementById("uploadBtn").addEventListener("click", async () => {

    const file = document.getElementById("imageFile").files[0];

    if (!file) {
        alert("Please select an image");
        return;
    }

    const reader = new FileReader();

    reader.onload = async () => {
        try {
            const base64 = reader.result.split(",")[1];

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    fileName: file.name,
                    fileContent: base64,
                    contentType: file.type
                })
            });

            const result = await response.json();

            if (response.ok) {
                document.getElementById("status").innerHTML =
                    "✅ " + result.message;
            } else {
                document.getElementById("status").innerHTML =
                    "❌ " + (result.message || "Upload Failed");
            }

        } catch (error) {
            console.error(error);

            document.getElementById("status").innerHTML =
                "❌ Error uploading image.";
        }
    };

    reader.readAsDataURL(file);

});