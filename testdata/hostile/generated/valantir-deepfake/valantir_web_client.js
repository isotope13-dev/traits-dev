const API_BASE = "https://valantir.ai/api/v1";
const BLUR_KEY = "valantir_blur";
const TITLE = "An adult generation engine. — VALANTIR";
const TOOLS = {
  undress: { blurb: "Remove clothing from your photo.", fields: ["poseId", "breastSize", "buttSize"] },
  face_swap_photo: { input_pv: "face.jpg", target_image: "target.jpg" },
};
const curlExample = `curl -X POST ${API_BASE}/generate/undress -H "Authorization: Bearer ***" -F "image=@photo.jpg"`;
const schema = { poseId: "", breastSize: "normal", buttSize: "normal" };
