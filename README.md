# Solidity 学习：手写 ERC20 / ERC721 + 本地部署

这是一个**入门级 Hardhat 项目**，帮助你完成这条学习路径：

1. 写一个最小可用 ERC20（`MyToken.sol`）
2. 写一个最小可用 ERC721（`MyNFT.sol`）
3. 在本地测试网（Hardhat node）部署与交互

---

## 0. 环境准备

- Node.js 18+
- npm 9+

安装依赖：

```bash
npm install
```

---

## 1. 合约说明

### ERC20: `contracts/MyToken.sol`
- 名称：`My Learning Token`
- 符号：`MLT`
- 部署时给 owner 初始供应量：1,000,000 MLT
- owner 可调用 `mint(to, amount)` 增发

### ERC721: `contracts/MyNFT.sol`
- 名称：`My Learning NFT`
- 符号：`MLNFT`
- owner 可调用 `mint(to)`，按 0,1,2... 递增 tokenId

---

## 2. 编译与测试

```bash
npm run compile
npm test
```

---

## 3. 部署到本地测试网

开两个终端：

### 终端 A：启动本地链

```bash
npm run node
```

你会看到一组测试账户和私钥。

### 终端 B：执行部署脚本

```bash
npm run deploy:local
```

脚本会：
- 部署 ERC20
- 部署 ERC721
- 给部署者增发 1000 个 MLT
- 给部署者铸造 1 个 NFT（tokenId 0）

---

## 4. 学习建议（下一步）

1. 给 ERC20 增加 `burn` / `pause`
2. 给 ERC721 增加 `tokenURI`（接入 IPFS）
3. 学习部署到 Sepolia（配置 RPC + 私钥）
4. 使用 Foundry 对比 Hardhat 体验

---

## 5. 常见问题

- `Error HH8`：检查 `hardhat.config.js` 和 Node 版本
- `insufficient funds`：确认是本地账户在签名
- 合约导入失败：确认 `@openzeppelin/contracts` 已安装
