import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customerName, items, totalAmount } = body;

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'No items in order' },
        { status: 400 }
      );
    }

    // 开始事务
    const result = await sql`
      INSERT INTO orders (customer_name, total_amount, status)
      VALUES (${customerName || 'Anonymous'}, ${totalAmount}, 'completed')
      RETURNING id
    `;

    const orderId = result[0].id;

    // 插入订单项
    for (const item of items) {
      await sql`
        INSERT INTO order_items (order_id, menu_item_id, quantity, price_at_time)
        VALUES (${orderId}, ${item.id}, ${item.quantity}, ${item.price})
      `;
    }

    return NextResponse.json({ 
      success: true, 
      orderId 
    });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const orders = await sql`
      SELECT 
        o.id,
        o.customer_name,
        o.total_amount,
        o.status,
        o.created_at,
        json_agg(
          json_build_object(
            'id', oi.id,
            'menu_item_id', oi.menu_item_id,
            'name', mi.name,
            'quantity', oi.quantity,
            'price_at_time', oi.price_at_time
          )
        ) as items
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      LEFT JOIN menu_items mi ON oi.menu_item_id = mi.id
      GROUP BY o.id
      ORDER BY o.created_at DESC
      LIMIT 20
    `;
    
    return NextResponse.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}
