-- Këto komanda janë qëllimisht të pavlefshme. Ekzekutoji veçmas
-- pasi të jenë krijuar tabelat, për të vërejtur refuzimin nga databaza.

-- Test i pavlefshëm 1: emri i rajonit është NOT NULL.
INSERT INTO regions(name) VALUES (NULL);
-- Rezultati i pritur: gabim për shkelje të kufizimit NOT NULL.

-- Test i pavlefshëm 2: region_id 99999 nuk ekziston (foreign key).
INSERT INTO destinations(region_id,category_id,name,description)
VALUES (99999,1,'Vend testues','Përshkrim i vlefshëm për test.');
-- Rezultati i pritur: gabim për shkelje të foreign key.
