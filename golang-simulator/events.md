#Events

## vamos receber
routCreated
- id
- distance-directions
- - lat
- - lng

### Execultar e retornar outro evento

### Efeito colateral (calcular o frete e retornar o evento)
FreightCalculated
- route_id
- amount

---

DeliveryStarted
- route_id


### efeito colateral

DriverMoved
- route_id
- lat
- lng