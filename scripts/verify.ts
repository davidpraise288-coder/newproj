import { ethers, run } from "hardhat";
import fs from "fs";
import path from "path";

async function main() {
  const network = await ethers.provider.getNetwork();
  const deploymentsDir = path.join(__dirname, "..", "deployments");
  const networkFile = path.join(deploymentsDir, `${network.name}.json`);

  if (!fs.existsSync(networkFile)) {
    console.error(`Deployment file not found: ${networkFile}`);
    process.exit(1);
  }

  const deployment = JSON.parse(fs.readFileSync(networkFile, 'utf8'));

  console.log(`Verifying contracts on ${network.name}...`);

  try {
    // Verify DeFi Token
    console.log("Verifying DefiToken...");
    await run("verify:verify", {
      address: deployment.defiToken,
      constructorArguments: [],
    });

    // Verify Governance Token
    console.log("Verifying GovernanceToken...");
    await run("verify:verify", {
      address: deployment.governanceToken,
      constructorArguments: [],
    });

    // Verify Staking Pool
    console.log("Verifying StakingPool...");
    await run("verify:verify", {
      address: deployment.stakingPool,
      constructorArguments: [deployment.defiToken, deployment.defiToken],
    });

    // Verify Liquidity Pool
    console.log("Verifying LiquidityPool...");
    await run("verify:verify", {
      address: deployment.liquidityPool,
      constructorArguments: [deployment.defiToken, deployment.governanceToken],
    });

    console.log("✅ All contracts verified successfully!");
  } catch (error) {
    console.error("Verification failed:", error);
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});