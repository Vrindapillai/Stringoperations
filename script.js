function handleStrings() {
  let name = document.getElementById("name").value;
  let address = document.getElementById("address").value;

  // Perform string handling
  document.getElementById("length").innerHTML = 
    "Length of Name: " + name.length + " | Length of Address: " + address.length;

  document.getElementById("uppercase").innerHTML = 
    "Uppercase Name: " + name.toUpperCase() + " | Uppercase Address: " + address.toUpperCase();

  document.getElementById("lowercase").innerHTML = 
    "Lowercase Name: " + name.toLowerCase() + " | Lowercase Address: " + address.toLowerCase();

  document.getElementById("concat").innerHTML = 
    "Concatenated: " + name.concat(" - ", address);

  document.getElementById("trimmed").innerHTML = 
    "Trimmed Name: '" + name.trim() + "' | Trimmed Address: '" + address.trim() + "'";
}
