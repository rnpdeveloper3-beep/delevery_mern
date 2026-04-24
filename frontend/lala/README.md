POST http://localhost:3000/api/v1/users/register
Body (form-data)

name: Shriniwas
gender: m
email: ssdnri@gmail.comd
phone: 12245622
lat: 13.0827
lng: 80.2707
avatar: (file attached)

{
  "message": "User registered successfully",
  "user": {
    "name": "Shriniwas",
    "gender": "m",
    "email": "ssdnri@gmail.comd",
    "phone": "12245622",
    "avatarUrl": "https://seenu-825612589347-eu-north-1-an.s3.eu-north-1.amazonaws.com/avatars/users/e92b85d7-8e7f-4c64-a430-52d7ac7293df-ba076068-3230-4c26-8530-700368d179f5.jpg",
    "location": {
      "lat": 13.0827,
      "lng": 80.2707
    }
  }
}