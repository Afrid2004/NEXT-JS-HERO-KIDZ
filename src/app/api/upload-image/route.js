export async function POST(request) {
  try {
    const apiKey = process.env.IMGBB_API_KEY;

    if (!apiKey) {
      return Response.json(
        { success: false, message: "ImgBB API key is missing." },
        { status: 500 },
      );
    }

    const formData = await request.formData();
    const image = formData.get("image");

    if (!image || typeof image === "string") {
      return Response.json(
        { success: false, message: "Please select an image." },
        { status: 400 },
      );
    }

    if (!image.type.startsWith("image/")) {
      return Response.json(
        { success: false, message: "Only image files are allowed." },
        { status: 400 },
      );
    }

    if (image.size > 10 * 1024 * 1024) {
      return Response.json(
        { success: false, message: "Image size must be below 10 MB." },
        { status: 400 },
      );
    }

    const imgbbForm = new FormData();
    imgbbForm.append("image", image, image.name);

    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${apiKey}`,
      {
        method: "POST",
        body: imgbbForm,
      },
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      return Response.json(
        {
          success: false,
          message: result.error?.message || "Image upload failed.",
        },
        { status: 400 },
      );
    }

    return Response.json({
      success: true,
      imageUrl: result.data.url,
      deleteUrl: result.data.delete_url,
    });
  } catch (error) {
    console.error("ImgBB Upload Error:", error);

    return Response.json(
      { success: false, message: "Something went wrong during image upload." },
      { status: 500 },
    );
  }
}
