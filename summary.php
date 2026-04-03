<?php
// Check if data was actually posted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $income = $_POST['income'] ?? 0;
    $spending = $_POST['spending'] ?? 0;
    $savings = $_POST['savings'] ?? 0;
    $remaining = $_POST['remaining'] ?? 0;
} else {
    // Redirect back if accessed directly without data
    header("Location: index.html");
    exit();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Final Budget Summary</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
    <div class="container mt-5">
        <div class="row justify-content-center">
            <div class="col-md-6">
                <div class="card shadow">
                    <div class="card-header bg-success text-white text-center">
                        <h4 class="mb-0">Budget Summary Report</h4>
                    </div>
                    <div class="card-body p-4">
                        <table class="table table-bordered">
                            <tr>
                                <th class="bg-light">Total Income</th>
                                <td class="text-end fw-bold">₱ <?php echo number_format($income, 2); ?></td>
                            </tr>
                            <tr>
                                <th class="bg-light">Total Spending</th>
                                <td class="text-end text-danger fw-bold">₱ <?php echo number_format($spending, 2); ?></td>
                            </tr>
                            <tr>
                                <th class="bg-light">Allocated Savings</th>
                                <td class="text-end text-primary fw-bold">₱ <?php echo number_format($savings, 2); ?></td>
                            </tr>
                            <tr class="table-dark">
                                <th>Remaining Balance</th>
                                <td class="text-end fw-bold">₱ <?php echo number_format($remaining, 2); ?></td>
                            </tr>
                        </table>
                        
                        <div class="alert <?php echo ($remaining >= 0) ? 'alert-success' : 'alert-danger'; ?> mt-3">
                            <?php 
                                if($remaining >= 0) {
                                    echo "Great! You are within your budget.";
                                } else {
                                    echo "Warning: You have exceeded your budget!";
                                }
                            ?>
                        </div>

                        <div class="text-center mt-4">
                            <a href="index.html" class="btn btn-outline-secondary">Create New Budget</a>
                            <button onclick="window.print()" class="btn btn-primary">Print Summary</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>