# contexto

Estamos trabajando un proyecto de automatizacion de pruebas, donde para un proyecto de automatizacion el dolor es actualizar los xpaths que tenemos de cada componente. Para poder minimizar el trabajo del rol de ingeniero de automatizacion de pruebas, necesitamos un proyecto que pueda ir a hacer el levantamiento de los xpaths de las pantallas que tenemos que automatizar. algunas pantallas se puede llegar por ruta y la otra puede ser por flujos e2e. 

# rol

El rol especificamente es el desarrollo de automatizacion de pruebas, donde se pueden crear flujos nuevos, mantenimiento de los flujos o creacion de flujos pendientes.

# objetivo

Desarrollar una solucion donde podamos levantar una pagina web, poder obtener los xpaths de los componentes utilizando el mcp de playwright


# output

La salida del proyecto sera un JSON estructurado con el listado de xpaths
## Estructura

'''json

{
    "nombre-componente" : "xpath",
    "nombre-componente" : "xpath",
    "nombre-componente" : "xpath",
    "nombre-componente" : "xpath"
}
'''


