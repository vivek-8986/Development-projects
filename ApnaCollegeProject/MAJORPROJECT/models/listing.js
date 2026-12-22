const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    type: String,
    default: "https://www.magnific.com/free-photo/beautiful-girl-standing-boat-looking-mountains-ratchaprapha-dam-khao-sok-national-park-surat-thani-province-thailand_13180933.htm#fromView=keyword&page=1&position=0&uuid=9f19db80-8dc6-4e01-b792-469871dbc0e8&track=ais_hybrid&query=Travel+destination",
    set: (v) =>
      v === ""
        ? "https://www.magnific.com/free-photo/beautiful-girl-standing-boat-looking-mountains-ratchaprapha-dam-khao-sok-national-park-surat-thani-province-thailand_13180933.htm#fromView=keyword&page=1&position=0&uuid=9f19db80-8dc6-4e01-b792-469871dbc0e8&track=ais_hybrid&query=Travel+destination"
        : v,
  },
  price: Number,
  location: String,
  country: String,
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
