export default function AvisoSistema({ mensagem, corAlerta }) {
    return <p style={{ color: corAlerta, fontWeight: '700' }}>{mensagem}</p>;
}
