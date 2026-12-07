function Car ({model, year, user}) {
  return (
    <p>
      {user} drives a {model} of {year}.
    </p>
  );
}

function Driver () {
  return (
    <Car
    user = "Tom"
    model = "Dodge"
    year = {2027}
    />
  )
}

export default Driver;