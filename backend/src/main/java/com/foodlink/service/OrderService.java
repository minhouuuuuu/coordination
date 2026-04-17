package com.foodlink.service;

import com.foodlink.model.Order;
import com.foodlink.model.OrderItem;
import com.foodlink.model.OrderStatus;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class OrderService {

    private final Map<String, Order> orders;

    public OrderService() {
        Order order1 = new Order(
            "1",
            OrderStatus.EN_PREPARATION,
            List.of(
                new OrderItem("Burger Classic", 9.90, 2),
                new OrderItem("Frites", 3.50, 2),
                new OrderItem("Coca-Cola", 2.50, 1)
            )
        );

        Order order2 = new Order(
            "2",
            OrderStatus.PRETE,
            List.of(
                new OrderItem("Pizza Margherita", 12.00, 1),
                new OrderItem("Salade César", 7.50, 1)
            )
        );

        Order order3 = new Order(
            "3",
            OrderStatus.EN_ATTENTE,
            List.of(
                new OrderItem("Sushi Mix (10 pièces)", 15.00, 1),
                new OrderItem("Soupe Miso", 4.00, 2),
                new OrderItem("Thé Vert", 2.00, 2)
            )
        );

        orders = Map.of(
            "1", order1,
            "2", order2,
            "3", order3
        );
    }

    public Optional<Order> findById(String id) {
        return Optional.ofNullable(orders.get(id));
    }
}
