console.log(`✅ API rodando na porta ${process.env.PORT}`)

// Criar pedido
app.post("/criar-pedido", async (req, res) => {
  try {
    const { userId, items, total } = req.body;

    // Aqui você pode integrar com Firebase Firestore ou banco de dados
    // Por enquanto, apenas simula a criação
    const orderId = `order_${Date.now()}`;

    console.log(`Pedido criado: ${orderId} para usuário ${userId}`);

    res.json({
      success: true,
      orderId,
      status: 'pending',
      message: 'Pedido criado com sucesso'
    });
  } catch (error) {
    console.error("Erro ao criar pedido:", error);
    res.status(500).json({ error: "Falha ao criar pedido" });
  }
});

// Atualizar status do pedido
app.put("/atualizar-pedido/:orderId", async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    // Aqui você pode integrar com Firebase Firestore ou banco de dados
    console.log(`Status do pedido ${orderId} atualizado para: ${status}`);

    res.json({
      success: true,
      orderId,
      status,
      message: 'Status atualizado com sucesso'
    });
  } catch (error) {
    console.error("Erro ao atualizar pedido:", error);
    res.status(500).json({ error: "Falha ao atualizar pedido" });
  }
});

// Buscar pedidos do usuário
app.get("/pedidos/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    // Aqui você pode buscar do Firebase Firestore ou banco de dados
    // Por enquanto, retorna um pedido de exemplo
    const mockOrder = {
      id: 'order_123',
      userId,
      items: [],
      total: 25.50,
      status: 'onTheWay',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    res.json([mockOrder]);
  } catch (error) {
    console.error("Erro ao buscar pedidos:", error);
    res.status(500).json({ error: "Falha ao buscar pedidos" });
  }
});

app.listen(process.env.PORT, () =>
  console.log(`✅ API rodando na porta ${process.env.PORT}`)
);
