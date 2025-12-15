# API Productos – Angular

Aplicación SPA desarrollada en Angular (standalone) que consume una API REST
mediante fetch. Permite listar productos, dar de alta nuevos elementos,
eliminarlos y filtrarlos por distintos criterios.

## Funcionalidades

- Listado de productos desde una API REST
- Alta de productos mediante formulario
- Eliminación de productos
- Filtros por nombre, categoría, precio y estado (Template-driven Forms)
- Maquetación con Bootstrap
- Arquitectura basada en componentes y servicio compartido

## API

La aplicación consume una API REST alojada en **JSONBlob**.

La URL original proporcionada en el enunciado devolvía un error **404**, por lo que
se ha creado un **JSONBlob propio** utilizando los datos facilitados por el profesor,
manteniendo así la conexión a una API externa funcional.

La comunicación con la API se realiza mediante el uso de `fetch`.

## Tecnologías utilizadas

- Angular 18 (Standalone Components)
- TypeScript
- Bootstrap
- JSONBlob
- Git / GitHub
