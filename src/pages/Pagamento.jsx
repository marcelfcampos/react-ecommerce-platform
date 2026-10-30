import { useRef } from "react";
import { useNavigate, Link, Navigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import ResumoCompra from "../components/ResumoCompra";
import { usePagamento } from "../hooks/usePagamento";
import { useCarrinho } from "../context/CarrinhoContext";

const schema = z.object({
  titular: z.string().trim().min(1, "Informe o nome do titular."),
  cartao: z
    .string()
    .refine(
      (valor) => valor.replace(/\D/g, "").length === 16,
      "Informe um cartão com 16 dígitos.",
    ),
  validade: z
    .string()
    .regex(
      /^(0[1-9]|1[0-2])\/\d{2}$/,
      "Use o formato MM/AA e um mês entre 01 e 12.",
    ),
  cvv: z.string().regex(/^\d{3}$/, "O CVV deve conter 3 dígitos."),
});

function formatarValidade(valor) {
  const numeros = valor.replace(/\D/g, "").slice(0, 4);

  if (numeros.length <= 2) {
    return numeros;
  }

  return `${numeros.slice(0, 2)}/${numeros.slice(2)}`;
}

function Pagamento() {
  const navigate = useNavigate();

  const titularRef = useRef(null);
  const cartaoRef = useRef(null);
  const validadeRef = useRef(null);
  const cvvRef = useRef(null);
  const botaoRef = useRef(null);

  const { itens, quantidadeTotal, valorTotal } = useCarrinho();
  const { processando, processarCompra } = usePagamento();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      titular: "",
      cartao: "",
      validade: "",
      cvv: "",
    },
  });

  async function onSubmit(dados) {
    const itensPedido = itens.map((item) => ({
      id: item.id,
      nome: item.nome,
      quantidade: item.quantidade,
      preco: item.preco,
    }));

    const pedido = {
      data: new Date().toLocaleString("pt-BR"),
      itens: itensPedido,
      quantidadeTotal,
      valorTotal,
    };

    const aprovado = await processarCompra(dados.cartao);

    if (aprovado) {
      navigate("/sucesso", {
        replace: true,
        state: { pedido },
      });
    } else {
      navigate("/falha", {
        replace: true,
      });
    }
  }

  if (itens.length === 0) {
    return <Navigate to="/carrinho" replace />;
  }

  const titularRegister = register("titular");
  const cartaoRegister = register("cartao");
  const validadeRegister = register("validade");
  const cvvRegister = register("cvv");

  return (
    <main className="page">
      <div className="container">
        <header className="header">
          <div>
            <p className="eyebrow">PAGAMENTO</p>
            <h1>Finalizar compra</h1>
            <p className="subtitle">
              Use somente dados fictícios. Esta é uma simulação local.
            </p>
          </div>
        </header>

        <section className="checkout-layout">
          <form
            className="payment-card"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <div className="form-group">
              <label htmlFor="titular">Nome do titular</label>
              <input
                id="titular"
                type="text"
                autoComplete="cc-name"
                placeholder="Ex.: Nome do titular"
                aria-invalid={Boolean(errors.titular)}
                aria-describedby={errors.titular ? "titular-error" : undefined}
                {...titularRegister}
                ref={(elemento) => {
                  titularRegister.ref(elemento);
                  titularRef.current = elemento;
                }}
                onKeyDown={(evento) => {
                  if (evento.key === "Enter") {
                    evento.preventDefault();
                    cartaoRef.current?.focus();
                  }
                }}
              />

              {errors.titular && (
                <p className="field-error" id="titular-error">
                  {errors.titular.message}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="cartao">Número do cartão</label>
              <input
                id="cartao"
                type="text"
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="0000 0000 0000 0000"
                maxLength={19}
                aria-invalid={Boolean(errors.cartao)}
                aria-describedby={errors.cartao ? "cartao-error" : undefined}
                {...cartaoRegister}
                ref={(elemento) => {
                  cartaoRegister.ref(elemento);
                  cartaoRef.current = elemento;
                }}
                onChange={(evento) => {
                  const numeros = evento.target.value.replace(/\D/g, "");

                  if (numeros.length === 16) {
                    validadeRef.current?.focus();
                  }
                }}
              />

              {errors.cartao && (
                <p className="field-error" id="cartao-error">
                  {errors.cartao.message}
                </p>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="validade">Validade</label>
                <input
                  id="validade"
                  type="text"
                  inputMode="numeric"
                  placeholder="MM/AA"
                  maxLength={5}
                  autoComplete="cc-exp"
                  aria-invalid={Boolean(errors.validade)}
                  aria-describedby={
                    errors.validade ? "validade-error" : undefined
                  }
                  {...validadeRegister}
                  ref={(elemento) => {
                    validadeRegister.ref(elemento);
                    validadeRef.current = elemento;
                  }}
                  onChange={(evento) => {
                    const formatado = formatarValidade(evento.target.value);

                    setValue("validade", formatado, {
                      shouldValidate: true,
                      shouldDirty: true,
                    });

                    if (formatado.length === 5) {
                      cvvRef.current?.focus();
                    }
                  }}
                />

                {errors.validade && (
                  <p className="field-error" id="validade-error">
                    {errors.validade.message}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="cvv">CVV</label>
                <input
                  id="cvv"
                  type="password"
                  inputMode="numeric"
                  placeholder="000"
                  maxLength={3}
                  autoComplete="cc-csc"
                  aria-invalid={Boolean(errors.cvv)}
                  aria-describedby={errors.cvv ? "cvv-error" : undefined}
                  {...cvvRegister}
                  ref={(elemento) => {
                    cvvRegister.ref(elemento);
                    cvvRef.current = elemento;
                  }}
                  onChange={(evento) => {
                    if (evento.target.value.length === 3) {
                      botaoRef.current?.focus();
                    }
                  }}
                />

                {errors.cvv && (
                  <p className="field-error" id="cvv-error">
                    {errors.cvv.message}
                  </p>
                )}
              </div>
            </div>

            {processando && (
              <div className="processing" role="status" aria-live="polite">
                Processando compra...
              </div>
            )}

            <button
              ref={botaoRef}
              className="button button--primary button--full"
              type="submit"
              disabled={processando}
            >
              {processando ? "Processando..." : "Confirmar pagamento"}
            </button>

            {!processando && (
              <Link className="back-link" to="/carrinho">
                Voltar para o carrinho
              </Link>
            )}
          </form>

          <ResumoCompra />
        </section>
      </div>
    </main>
  );
}

export default Pagamento;
