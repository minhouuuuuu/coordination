package com.foodlink.model;

import java.util.List;

public record Order(String id, OrderStatus status, List<OrderItem> items) {
}
