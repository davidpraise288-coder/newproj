import { ethers } from "hardhat";
import fs from "fs";
import path from "path";

interface DeploymentAddresses {
  defiToken: string;
  governanceToken: string;
  stakingPool: string;
  liquidityPool: string;
  deployer: string;
  network: string;
  blockNumber: number;
}

async function main() {
  const [deployer] = await ethers.getSigners();
  const network = await ethers.provider.getNetwork();
  
  console.log("Deploying contracts with the account:", deployer.address);
  console.log("Network:", network.name);
  console.log("Chain ID:", network.chainId);
  console.log("Account balance:", ethers.formatEther(await deployer.provider.getBalance(deployer.address)));

  // Deploy DeFi Token
  console.log("\n🚀 Deploying DefiToken...");
  const DefiToken = await ethers.getContractFactory("DefiToken");
  const defiToken = await DefiToken.deploy();
  await defiToken.waitForDeployment();
  const defiTokenAddress = await defiToken.getAddress();
  console.log("✅ DefiToken deployed to:", defiTokenAddress);

  // Deploy Governance Token
  console.log("\n🚀 Deploying GovernanceToken...");
  const GovernanceToken = await ethers.getContractFactory("GovernanceToken");
  const governanceToken = await GovernanceToken.deploy();
  await governanceToken.waitForDeployment();
  const governanceTokenAddress = await governanceToken.getAddress();
  console.log("✅ GovernanceToken deployed to:", governanceTokenAddress);

  // Deploy Staking Pool
  console.log("\n🚀 Deploying StakingPool...");
  const StakingPool = await ethers.getContractFactory("StakingPool");
  const stakingPool = await StakingPool.deploy(defiTokenAddress, defiTokenAddress);
  await stakingPool.waitForDeployment();
  const stakingPoolAddress = await stakingPool.getAddress();
  console.log("✅ StakingPool deployed to:", stakingPoolAddress);

  // Deploy Liquidity Pool
  console.log("\n🚀 Deploying LiquidityPool...");
  const LiquidityPool = await ethers.getContractFactory("LiquidityPool");
  const liquidityPool = await LiquidityPool.deploy(defiTokenAddress, governanceTokenAddress);
  await liquidityPool.waitForDeployment();
  const liquidityPoolAddress = await liquidityPool.getAddress();
  console.log("✅ LiquidityPool deployed to:", liquidityPoolAddress);

  // Setup initial configurations
  console.log("\n⚙️ Setting up initial configurations...");
  
  // Add staking pool as minter for rewards
  await defiToken.addMinter(stakingPoolAddress);
  console.log("✅ Added StakingPool as minter for DefiToken");
  
  // Transfer some tokens to staking pool for rewards
  const rewardAmount = ethers.parseEther("1000000"); // 1M tokens
  await defiToken.transfer(stakingPoolAddress, rewardAmount);
  console.log("✅ Transferred reward tokens to StakingPool");
  
  // Notify reward amount
  await stakingPool.notifyRewardAmount(rewardAmount);
  console.log("✅ Notified StakingPool of reward amount");

  // Get current block number
  const blockNumber = await ethers.provider.getBlockNumber();

  // Prepare deployment addresses
  const deploymentAddresses: DeploymentAddresses = {
    defiToken: defiTokenAddress,
    governanceToken: governanceTokenAddress,
    stakingPool: stakingPoolAddress,
    liquidityPool: liquidityPoolAddress,
    deployer: deployer.address,
    network: network.name,
    blockNumber: blockNumber
  };

  // Save deployment addresses
  const deploymentsDir = path.join(__dirname, "..", "deployments");
  if (!fs.existsSync(deploymentsDir)) {
    fs.mkdirSync(deploymentsDir, { recursive: true });
  }

  const networkFile = path.join(deploymentsDir, `${network.name}.json`);
  fs.writeFileSync(networkFile, JSON.stringify(deploymentAddresses, null, 2));
  console.log(`\n📄 Deployment addresses saved to: ${networkFile}`);

  // Generate .env entries
  console.log("\n📋 Add these to your .env file:");
  console.log(`NEXT_PUBLIC_DEFI_TOKEN_ADDRESS=${defiTokenAddress}`);
  console.log(`NEXT_PUBLIC_GOVERNANCE_TOKEN_ADDRESS=${governanceTokenAddress}`);
  console.log(`NEXT_PUBLIC_STAKING_POOL_ADDRESS=${stakingPoolAddress}`);
  console.log(`NEXT_PUBLIC_LIQUIDITY_POOL_ADDRESS=${liquidityPoolAddress}`);
  console.log(`NEXT_PUBLIC_CHAIN_ID=${network.chainId}`);

  console.log("\n🎉 Deployment completed successfully!");
  
  // Verification instructions
  if (network.name !== "hardhat" && network.name !== "localhost") {
    console.log("\n🔍 To verify contracts on Etherscan, run:");
    console.log(`npx hardhat verify --network ${network.name} ${defiTokenAddress}`);
    console.log(`npx hardhat verify --network ${network.name} ${governanceTokenAddress}`);
    console.log(`npx hardhat verify --network ${network.name} ${stakingPoolAddress} ${defiTokenAddress} ${defiTokenAddress}`);
    console.log(`npx hardhat verify --network ${network.name} ${liquidityPoolAddress} ${defiTokenAddress} ${governanceTokenAddress}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});