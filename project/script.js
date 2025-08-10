function initMap() {
  var lat = parseFloat(document.getElementById("latitude").value);
  var lng = parseFloat(document.getElementById("longitude").value);
  var location = { lat: lat, lng: lng };
  var map = new google.maps.Map(document.getElementById("map"), {
    zoom: 15,
    center: location,
  });
  var marker = new google.maps.Marker({
    position: location,
    map: map,
  });
}


function classifyBlackspot() {
  var latitude = parseFloat(document.getElementById("latitude").value);
  var longitude = parseFloat(document.getElementById("longitude").value);
  var accidents = parseInt(document.getElementById("accidents").value);
  var fatalities = parseInt(document.getElementById("fatalities").value);

  if (accidents >= 5 | fatalities >= 10) {
    var mapOptions = {
      center: new google.maps.LatLng(latitude, longitude),
      zoom: 12,
    };

    var map = new google.maps.Map(document.getElementById("map"), mapOptions);

    var marker = new google.maps.Marker({
      position: { lat: latitude, lng: longitude },
      map: map,
      title: "Blackspot Location",
    });
    document.getElementById("map").innerHTML = "BlackSpot.";
  } else {
    document.getElementById("map").innerHTML = "Not a BlackSpot.";
  }
}