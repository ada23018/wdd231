import "../css/style.css";
import "../css/visitor-center.css";
import { getParkData, getParkVisitorCenterDetails } from "./parkService.mjs";
import setHeaderFooter from "./setHeaderFooter.mjs";
import {
  vcTitleTemplate,
  vcInfoTemplate,
  vcDetailsTemplate,
  vcAddressesListTemplate,
  vcDirectionsTemplate,
  vcAmenityTemplate,
  vcContactsTemplate,
  vcImageTemplate,
  listTemplate
} from "./templates.mjs";

function getParam(param) {
  const search = location.search;
  const params = new URLSearchParams(search);
  return params.get(param);
}

function setVisitorCenter(data) {
  document.querySelector(".vc-name").innerHTML = vcTitleTemplate(data.name);

  document.querySelector(".vc-info").innerHTML = vcInfoTemplate(data);

  const details = [
    vcDetailsTemplate(
      "vcAddresses",
      "heading-icon_map-pin",
      "Addresses",
      vcAddressesListTemplate(data.addresses)
    ),
    vcDetailsTemplate(
      "vcDirections",
      "directions",
      "Directions",
      vcDirectionsTemplate(data.directionsInfo)
    ),
    vcDetailsTemplate(
      "vcAmenities",
      "heading-icon_info",
      "Amenities",
      listTemplate(data.amenities, vcAmenityTemplate)
    ),
    vcDetailsTemplate(
      "vcContact",
      "phone",
      "Contact Information",
      vcContactsTemplate(data.contacts)
    )
  ];
  document.querySelector(".vc-details-list").innerHTML = details.join("");

  document.querySelector(".vc-gallery ul").innerHTML = listTemplate(
    data.images,
    vcImageTemplate
  );
}

async function init() {
  const parkData = await getParkData();
  const id = getParam("id");
  const centerDetails = await getParkVisitorCenterDetails(id);

  setHeaderFooter(parkData);
  setVisitorCenter(centerDetails);
}

init();
