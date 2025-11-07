
ICECAST RELAY - Pacote pronto para deploy no Vercel
===============================================

Arquivos inclusos:
 - relay.js
 - package.json
 - vercel.json

Configuração padrão:
 - STREAM_URL configurado dentro do relay.js usa, por padrão:
   http://177.136.186.4:8000/stream

Se quiser alterar a URL sem editar o arquivo:
 - Ao usar o Vercel, crie a variável de ambiente STREAM_URL no painel do projeto
   e atribua o valor: http://177.136.186.4:8000/stream

PASSO A PASSO (iniciantes) - Deploy pelo painel do Vercel (web):
1) Crie uma conta em https://vercel.com (ou faça login).
2) No painel, clique em "New Project".
3) Escolha "Import Project" -> "Upload" (ou "Git" se preferir enviar por repositório).
4) Selecione a pasta que contém os arquivos deste pacote (relay.js, package.json, vercel.json).
5) Clique em "Deploy".
6) Ao final do deploy, será gerado um URL tipo:
     https://seunomeprojeto.vercel.app
   O stream estará disponível em:
     https://seunomeprojeto.vercel.app/stream

PASSO A PASSO (opção pela CLI - avançado):
1) Instale o Vercel CLI: npm i -g vercel
2) No terminal, acesse a pasta do projeto.
3) Execute: vercel
   Siga as instruções para vincular ao seu usuário.
4) Para deploy de produção: vercel --prod

TESTES IMPORTANTES:
 - Em um celular usando dados móveis (4G), abra:
     http://177.136.186.4:8000/stream
   e verifique se o áudio toca. Se não tocar:
   - Confira redirecionamento de porta (port forwarding) no roteador para a porta 8000 -> IP local do PC.
   - Verifique firewall do Windows (liberar porta 8000 TCP).
   - Confirme que o Icecast está rodando e o mountpoint /stream existe.

DICAS:
 - Se o provedor bloquear conexões, considere usar uma VPS para hospedar o Icecast ou usar um relay remoto.
 - Para usar HTTPS no player embutido, prefira usar o relay público do Vercel (https) no tag <audio>.

Exemplo de player para seu site (use o link do Vercel após deploy):
<audio controls autoplay>
  <source src="https://seunomeprojeto.vercel.app/stream" type="audio/mpeg">
  Seu navegador não suporta o player de áudio.
</audio>

Se precisar, posso gerar também um ZIP contendo estes arquivos e instruções adicionais passo-a-passo com prints (se desejar).
