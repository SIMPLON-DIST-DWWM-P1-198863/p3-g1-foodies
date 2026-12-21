CREATE TABLE users (
    id_user INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    username VARCHAR(39) NOT NULL,
    email VARCHAR(320) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE product_references (
    id_product_reference INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    barcode VARCHAR(13) UNIQUE NOT NULL,
    product_name TEXT NOT NULL,
    images TEXT NULLABLE,
    nutriscore_grade VARCHAR(1) NULLABLE 
);

CREATE TABLE food (
    id_food INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    expiration_at DATE NOT NULL,
    created_at DATE NOT NULL DEFAULT CURRENT_DATE,
    product_type VARCHAR(25) NOT NULL,
    quantity INT NOT NULL,
    id_user INT NOT NULL,
    id_product_reference INT NOT NULL,

    FOREIGN KEY (id_user) REFERENCES users(id_user),
    FOREIGN KEY (id_product_reference)
        REFERENCES product_references(id_product_reference)
);

CREATE TABLE blog (
    id_news INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    created_at TIMESTAMPTZ(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    content TEXT NOT NULL,
    author VARCHAR(39) NOT NULL
);