/* global use, db */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

//const database = 'NEW_DATABASE_NAME';
//const collection = 'NEW_COLLECTION_NAME';

// Create a new database.
//use(database);

// Create a new collection.
//db.createCollection(collection);

// The prototype form to create a collection:
/* db.createCollection( <name>,
  {
    capped: <boolean>,
    autoIndexId: <boolean>,
    size: <number>,
    max: <number>,
    storageEngine: <document>,
    validator: <document>,
    validationLevel: <string>,
    validationAction: <string>,
    indexOptionDefaults: <document>,
    viewOn: <string>,
    pipeline: <pipeline>,
    collation: <document>,
    writeConcern: <document>,
    timeseries: { // Added in MongoDB 5.0
      timeField: <string>, // required for time series collections
      metaField: <string>,
      granularity: <string>,
      bucketMaxSpanSeconds: <number>, // Added in MongoDB 6.3
      bucketRoundingSeconds: <number>, // Added in MongoDB 6.3
    },
    expireAfterSeconds: <number>,
    clusteredIndex: <document>, // Added in MongoDB 5.3
  }
)*/

// More information on the `createCollection` command can be found at:
// https://www.mongodb.com/docs/manual/reference/method/db.createCollection/


//CREATE


// Creamos y seleccionar base de datos
use("HotelDB");

// Insertar documento principal del hotel
db.hotel.insertOne({
  "nombre": "Hotel Azure Paradise",
  "direccion": "Av. Principal #321, San Salvador",
  "telefono": "+503 2222 9999",
  
  "empleados": [
    { "nombre": "Carlos Ramírez", "cargo": "Gerente", "telefono": "555-1001", "email": "carlos.gerente@hotel.com" },
    { "nombre": "Ana Torres", "cargo": "Recepcionista", "telefono": "555-1002", "email": "ana.recepcionista@hotel.com" },
    { "nombre": "Luis Hernández", "cargo": "Asistente", "telefono": "555-1003", "email": "luis.asistente@hotel.com" }
  ],
  
  "habitaciones": [
    { "numero": 101, "categoria": "Individual", "precio": 40, "disponible": true, "servicios": ["Closet", "1 baño", "1 cama", "Plancha"] },
    { "numero": 102, "categoria": "Doble", "precio": 60, "disponible": true, "servicios": ["Closet", "1 baño", "2 camas", "Televisor"] },
    { "numero": 103, "categoria": "Triple", "precio": 80, "disponible": false, "servicios": ["Closet", "1 baño", "3 camas", "Televisor", "Videojuegos"] },
    { "numero": 201, "categoria": "Rey", "precio": 120, "disponible": true, "servicios": ["Closet", "2 baños", "Cama King", "Televisor", "Comida en cama"] },
    { "numero": 202, "categoria": "Emperador", "precio": 200, "disponible": true, "servicios": ["Closet", "2 baños", "Cama King XL", "Televisor Smart", "Videojuegos", "Bebidas ilimitadas"] }
  ],
  
  "reservaciones": [
    {
      "cliente": { "nombre": "Juan Pérez", "telefono": "7777-1111", "email": "juan.perez@gmail.com" },
      "habitacion_numero": 103,
      "fecha_inicio": new Date("2025-09-10"),
      "fecha_fin": new Date("2025-09-12"),
      "estado": "Confirmada"
    },
    {
      "cliente": { "nombre": "María Gómez", "telefono": "7777-2222", "email": "maria.gomez@hotmail.com" },
      "habitacion_numero": 201,
      "fecha_inicio": new Date("2025-09-20"),
      "fecha_fin": new Date("2025-09-25"),
      "estado": "Pendiente"
    }
  ]
});



//READ


//Leer todo
db.hotel.find().pretty();

//Leer por hotel
db.hotel.findOne({ "nombre": "Hotel Azure Paradise" });

//Leer habitaciones disponibles
db.hotel.aggregate([
  { $unwind: "$habitaciones" },
  { $match: { "habitaciones.disponible": true } },
  { $project: { _id: 0, "habitaciones": 1 } }
]);


//UPDATE

//Agregar empleado
db.hotel.updateOne(
  { "nombre": "Hotel Azure Paradise" },
  { $push: { "empleados": { "nombre": "Pedro López", "cargo": "Conserje", "telefono": "555-1004", "email": "pedro.conserje@hotel.com" } } }
);

//Agregar reservacion
db.hotel.updateOne(
  { "nombre": "Hotel Azure Paradise" },
  { $push: { "reservaciones": {
      "cliente": { "nombre": "Lucía Ramírez", "telefono": "7777-3333", "email": "lucia.ramirez@gmail.com" },
      "habitacion_numero": 102,
      "fecha_inicio": new Date("2025-10-05"),
      "fecha_fin": new Date("2025-10-08"),
      "estado": "Pendiente"
  } } }
);


//DELETE

//Cambiar disponibilidad
db.hotel.updateOne(
  { "nombre": "Hotel Azure Paradise", "habitaciones.numero": 101 },
  { $set: { "habitaciones.$.disponible": false } }
);

//Eliminar Hotel
db.hotel.deleteOne({ "nombre": "Hotel Azure Paradise" });

//Eliminar Reserva
db.hotel.updateOne(
  { "nombre": "Hotel Azure Paradise" },
  { $pull: { "reservaciones": { "cliente.nombre": "Juan Pérez" } } }
);

//Eliminar Empleado
db.hotel.updateOne(
  { "nombre": "Hotel Azure Paradise" },
  { $pull: { "empleados": { "nombre": "Ana Torres" } } }
);

//Eliminar Habitación
db.hotel.updateOne(
  { "nombre": "Hotel Azure Paradise" },
  { $pull: { "habitaciones": { "numero": 103 } } }
);
