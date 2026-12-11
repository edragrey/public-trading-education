---
title: What your wallet is actually authorising
module: defi-in-practice
order: 10
summary: Follow a DeFi transaction from the website to the blockchain and read the permissions it can leave behind.
date: 2026-12-11
needs: defi-stablecoins-and-nfts
---

## Follow the three layers

A DeFi app has a website, a wallet and one or more smart contracts. The website builds a request. The wallet shows what you are being asked to sign. The chain records a transaction when it is submitted and confirmed. An app can be hard to reach while its contracts still exist. A familiar-looking interface can also generate a request for a different contract.

A wallet controls keys. Your token balance lives on the chain. A signed transaction can transfer tokens, change a permission or call a contract. A message signature can also carry authority later. An ERC-2612 permit, for example, can authorise an ERC-20 allowance even though the wallet initially asks you to sign a message.

## Allowance is a separate decision

On Ethereum and other EVM chains, an ERC-20 approval lets a named spender transfer up to an allowance for a specific token. The spender is an address, often a contract. Approving and swapping are different actions. An allowance can survive the swap, and disconnecting the website leaves the on-chain permission in place. Revoking an allowance can prevent future transfers under that allowance. A transfer that already settled is a separate matter.

Read the chain, token address, spender, amount, and any deadline. Compare the request with the protocol's documented deployment for that network. The same ticker can refer to different contracts. A limited allowance caps what this permission can spend. It still matters who receives it and whether additional signatures grant different permissions.

## Try it

You want to swap 80 units of fictional USD-A. A wallet shows an unlimited approval of USD-A for a contract you cannot match to the app's documentation. The network is correct. Name three facts you still need before judging the request.

<details>
<summary>Compare your answer</summary>

You need the exact token contract, a verified spender address, and a reason the scope exceeds the 80 units in the planned swap. A correct network confirms only one part of the request. In this exercise the request stays unsigned while the discrepancy is unresolved.

</details>

## Check yourself

<details>
<summary>You close the browser after a swap. What happens to the remaining allowance?</summary>

Closing the browser does not change the allowance stored on the chain. Read the current permission for that token, spender and network.

</details>

## Sources

- [Ethereum ERC-20 token standard](https://eips.ethereum.org/EIPS/eip-20)
- [Ethereum ERC-2612 signed approvals](https://eips.ethereum.org/EIPS/eip-2612)
- [Ethereum guide to reviewing and revoking token access](https://ethereum.org/guides/how-to-revoke-token-access/)
