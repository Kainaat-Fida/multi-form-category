// utils/cloudinary.js

export const loadCloudinaryWidget = () => {
  return new Promise((resolve) => {
    if (window.cloudinary) return resolve(window.cloudinary);

    const script = document.createElement("script");
    script.src = "https://widget.cloudinary.com/v2.0/global/all.js";
    script.type = "text/javascript";
    script.async = true;
    script.onload = () => resolve(window.cloudinary);
    document.body.appendChild(script);
  });
};

export const openCloudinaryWidget = async (callback, multiple = true, folder = "products") => {
  const cloudinary = await loadCloudinaryWidget();

  if (!cloudinary) {
    console.error("Cloudinary widget not loaded");
    return;
  }

  cloudinary.openUploadWidget(
    {
      cloudName: "dtaxzwrqb",
      uploadPreset: "unsigned_preset_products",
      folder: folder,
      multiple: multiple,
      sources: ["local", "url", "camera", "image_search"],
      cropping: false,
      maxFileSize: 5000000, 
    },
    (error, result) => {
      if (error) {
        console.error("Cloudinary widget error:", error);
        return;
      }

      if (result.event === "success") {
        console.log("Uploaded file:", result.info.secure_url);
        callback(result.info.secure_url);
      }
    }
  );
};
