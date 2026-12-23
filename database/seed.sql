USE explore_kosovo;
INSERT INTO regions(name) VALUES
('Prizren'),('Pejë'),('Prishtinë'),('Gjakovë'),('Mitrovicë'),('Ferizaj');

INSERT INTO categories(name) VALUES ('Natyrë'),('Kulturë'),('Qytet');

INSERT INTO users(display_name,email) VALUES
('Vizitor shembull','vizitor@example.com');

INSERT INTO destinations(region_id,category_id,name,description,image_url) VALUES
(1,2,'Kalaja e Prizrenit','Monument historik me pamje panoramike mbi qytetin e Prizrenit.',NULL),
(2,1,'Gryka e Rugovës','Peizazh malor i njohur për bukurinë natyrore dhe ecje.',NULL),
(3,1,'Liqeni i Batllavës','Liqen piktoresk për pushim dhe shëtitje.',NULL),
(4,1,'Ujëvarat e Mirushës','Park natyror me ujëvara dhe liqene të vegjël.',NULL);

INSERT INTO favorites(user_id,destination_id) VALUES (1,1),(1,3);
