import db from "#db/client";

await db.connect();
await seedEmployees();
await db.end();
console.log("🌱 Database seeded.");

async function seedEmployees() {
  // TODO
  const SQL = `
  INSERT INTO employees(name, birthday, salary) VALUES('Erica Round', '2000-01-12', '78000');
  INSERT INTO employees(name, birthday, salary) VALUES('Jessica Newland', '2000-10-28', '79000');
  INSERT INTO employees(name, birthday, salary) VALUES('Eric Bradford', '2001-11-30', '102000');
  INSERT INTO employees(name, birthday, salary) VALUES('Ansley Erickson', '1998-04-17', '98000');
  INSERT INTO employees(name, birthday, salary) VALUES('Bertrude Malcom', '2003-07-12', '87000');
  INSERT INTO employees(name, birthday, salary) VALUES('Finley Finch', '2000-03-19', '69000');
  INSERT INTO employees(name, birthday, salary) VALUES('Sara Newsom', '1997-09-30', '120000');
  INSERT INTO employees(name, birthday, salary) VALUES('Brad Sentian', '1989-12-21', '110000');
  INSERT INTO employees(name, birthday, salary) VALUES('Claire Nolan', '2001-03-24', '97000');
  INSERT INTO employees(name, birthday, salary) VALUES('Kyle Roszell', '2003-03-16', '115000');

  
  `;
  await db.query(SQL);
}
