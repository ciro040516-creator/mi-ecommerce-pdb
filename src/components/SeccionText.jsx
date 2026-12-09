import './SeccionText.css'


function SeccionText (){
    return (
        <div className="text">
            <h1>Bienvenidos a ProyectosDi&Bere</h1>
            <p>Todo gran proyecto nace de la búsqueda de nuevas oportunidades. Así
            nació Proyectos Di&Bere, con la misión de impulsar el crecimiento digital de tu empresa.</p>
            <p>Desarrollamos sitios web modernos, rápidos y optimizados que trasladan la calidez de tu negocio físico al mundo online. Dar el primer paso
                digital es un desafío, pero el destino vale la pena. ¡Sueña en grande, nosotros lo hacemos posible!</p>
        <p>Hoy podemos ofrecer:</p>
        <div className="card">
                <div className="card-body">
                    📱
                    <h5>Diseño responsive</h5>
                    <p>Soluciones web adaptables a cualquier formato y dispositivo.</p>
                </div>
                <div className="card-body">
                    💻
                    <h5>Soporte técnico</h5>
                    <p>Continuidad, optimización y soporte del sistema 24/7.</p>
                </div>
                <div className="card-body">
                    🖥️
                    <h5>Diseño a la medida</h5>
                    <p>Desarrollo 100% personalizado.</p>
                </div>
        </div>

        </div>
    )
}

export default SeccionText