const multer = require("multer");
const path = require("path");
const firebaseConfig = require("../config/firebase.config");

const {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
} = require("firebase/storage");

// Initialize Firebase Storage
const { initializeApp } = require("firebase/app");
const app = initializeApp(firebaseConfig);
const firebaseStorage = getStorage(app);

//set storage engine
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 1000000 }, // 1MB
  fileFilter: (req, file, cb) => {
    checkFileType(file, cb);
  },
}).single("file");

function checkFileType(file, cb) {
  const filetypes = /jpeg|jpg|png|gif|webp/;
  const extName = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);
  if (mimetype && extName) {
    return cb(null, true);
  } else {
    cb("Error: Images Only!");
  }
}

// Upload to Firebase Storage
async function uploadToFirebase(req, res, next) {
  if (!req.cover) {
    next();
    return;
  }
  //save location
  const storageRef = ref(firebaseStorage, `uploads/${req.cover.originalname}`);

  const metadata = {
    contentType: req.cover.mimetype,
  };
  try {
    const snapshot = await uploadBytesResumable(storageRef, req.cover.buffer, metadata);
     };
    //get url from firebase
    req.cover.firebaseUrl = await getDownloadURL(snapshot.ref);
    next();
 
}
